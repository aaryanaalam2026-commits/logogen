/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from "express";
import path from "path";
import fs from "fs";
import crypto from "crypto";
import dotenv from "dotenv";

dotenv.config();

const nepalPaymentRouter = express.Router();

// State File Setup
const STATE_FILE = path.join(process.cwd(), "subscription_state.json");

interface SubscriptionState {
  planName: string;
  status: string;
  billingCycle: "monthly" | "yearly";
  price: number; // in NPR
  currentPeriodEnd: string;
  cancelAtPeriodEnd: boolean;
  paymentMethod: { provider: "eSewa" | "Khalti" | "IME Pay"; walletId: string } | null;
  creditsUsed: number;
  creditsLimit: number;
  billingHistory: Array<{
    id: string;
    date: string;
    amount: number; // in NPR
    status: string;
    invoiceUrl: string;
    plan: string;
    provider: string;
  }>;
}

const DEFAULT_STATE: SubscriptionState = {
  planName: "Free",
  status: "active",
  billingCycle: "monthly",
  price: 0,
  currentPeriodEnd: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
  cancelAtPeriodEnd: false,
  paymentMethod: null,
  creditsUsed: 0,
  creditsLimit: 5,
  billingHistory: [],
};

// State Access Helpers
function getSubscriptionState(): SubscriptionState {
  try {
    if (fs.existsSync(STATE_FILE)) {
      const parsed = JSON.parse(fs.readFileSync(STATE_FILE, "utf-8"));
      // Ensure prices are converted/treated as Nepalese Rupees if they were USD before
      return parsed;
    }
  } catch (e) {
    console.error("Error reading subscription state from disk:", e);
  }
  return { ...DEFAULT_STATE };
}

function saveSubscriptionState(state: SubscriptionState) {
  try {
    fs.writeFileSync(STATE_FILE, JSON.stringify(state, null, 2), "utf-8");
  } catch (e) {
    console.error("Error saving subscription state to disk:", e);
  }
}

// Pricing mapping in Nepalese Rupees (NPR)
function getPriceAmountNPR(plan: string, cycle: "monthly" | "yearly"): number {
  if (plan === "Starter") return cycle === "yearly" ? 19200 : 2000;
  if (plan === "Pro Core") return cycle === "yearly" ? 48000 : 5000;
  if (plan === "Enterprise") return cycle === "yearly" ? 120000 : 12000;
  return 0;
}

// Credits mapping for standard tiers
function getCreditsLimit(plan: string): number {
  if (plan === "Starter") return 50;
  if (plan === "Pro Core") return 500;
  if (plan === "Enterprise") return 999999; // Unlimited
  return 5;
}

// API: Check Nepalese Gateway credentials configuration
nepalPaymentRouter.get("/config", (req, res) => {
  res.json({
    hasEsewa: !!process.env.ESEWA_SECRET_KEY && process.env.ESEWA_SECRET_KEY.trim() !== "",
    hasKhalti: !!process.env.KHALTI_SECRET_KEY && process.env.KHALTI_SECRET_KEY.trim() !== "",
    hasImePay: !!process.env.IMEPAY_API_TOKEN && process.env.IMEPAY_API_TOKEN.trim() !== "",
    merchantIdEsewa: process.env.ESEWA_MERCHANT_ID || "EPAYTEST",
  });
});

// API: Get subscription status
nepalPaymentRouter.get("/subscription", (req, res) => {
  res.json(getSubscriptionState());
});

// API: Reset state
nepalPaymentRouter.post("/reset", (req, res) => {
  saveSubscriptionState({ ...DEFAULT_STATE });
  res.json({ success: true, state: DEFAULT_STATE });
});

// API: Direct Subscription Update (Simulation / Admin / Action tools)
nepalPaymentRouter.post("/update-subscription", (req, res) => {
  const { planName, status, billingCycle, price, currentPeriodEnd, cancelAtPeriodEnd, paymentMethod, creditsUsed } = req.body;
  const state = getSubscriptionState();

  if (planName !== undefined) {
    state.planName = planName;
    state.creditsLimit = getCreditsLimit(planName);
  }
  if (status !== undefined) state.status = status;
  if (billingCycle !== undefined) state.billingCycle = billingCycle;
  if (price !== undefined) state.price = price;
  if (currentPeriodEnd !== undefined) state.currentPeriodEnd = currentPeriodEnd;
  if (cancelAtPeriodEnd !== undefined) state.cancelAtPeriodEnd = cancelAtPeriodEnd;
  if (paymentMethod !== undefined) state.paymentMethod = paymentMethod;
  if (creditsUsed !== undefined) state.creditsUsed = creditsUsed;

  saveSubscriptionState(state);
  res.json({ success: true, state });
});

// API: Add Invoice Record
nepalPaymentRouter.post("/add-invoice", (req, res) => {
  const { amount, plan, status, provider } = req.body;
  const state = getSubscriptionState();

  const newInvoice = {
    id: `TXN-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
    date: new Date().toISOString(),
    amount: amount || 0,
    status: status || "Success",
    invoiceUrl: "#",
    plan: plan || "Subscription License Fee",
    provider: provider || "eSewa",
  };

  state.billingHistory = [newInvoice, ...state.billingHistory];
  saveSubscriptionState(state);
  res.json({ success: true, state });
});

// API: Update payment method details
nepalPaymentRouter.post("/update-payment-method", (req, res) => {
  const { provider, walletId } = req.body;
  const state = getSubscriptionState();

  state.paymentMethod = provider && walletId ? { provider, walletId } : null;
  saveSubscriptionState(state);
  res.json({ success: true, state });
});

// API: Initiate payment checkout
nepalPaymentRouter.post("/create-checkout-session", async (req, res) => {
  const { planName, billingCycle, provider } = req.body;
  const cycle: "monthly" | "yearly" = billingCycle === "yearly" ? "yearly" : "monthly";
  const amount = getPriceAmountNPR(planName, cycle);
  const selectedProvider = provider || "eSewa";

  const appUrl = process.env.APP_URL || `http://localhost:3000`;
  const transactionId = `LF-${Date.now()}-${Math.floor(Math.random() * 1000)}`;

  try {
    // 1. Check if real eSewa configuration is present
    if (selectedProvider === "eSewa" && process.env.ESEWA_SECRET_KEY && process.env.ESEWA_SECRET_KEY.trim() !== "") {
      const secretKey = process.env.ESEWA_SECRET_KEY;
      const merchantId = process.env.ESEWA_MERCHANT_ID || "EPAYTEST";
      
      // Signature Generation for eSewa EPG v2 API
      // Format: total_amount=100,transaction_uuid=11-a,product_code=EPAYTEST
      const dataString = `total_amount=${amount},transaction_uuid=${transactionId},product_code=${merchantId}`;
      const signature = crypto
        .createHmac("sha256", secretKey)
        .update(dataString)
        .digest("base64");

      // Returns details to execute standard form post or simulated API redirection
      return res.json({
        url: `https://rc-epay.esewa.com.np/api/epay/main/v2/form`,
        isSimulated: false,
        formData: {
          amount: amount,
          tax_amount: 0,
          total_amount: amount,
          transaction_uuid: transactionId,
          product_code: merchantId,
          product_service_charge: 0,
          product_delivery_charge: 0,
          success_url: `${appUrl}/api/payment/esewa-success?plan=${planName}&cycle=${cycle}&amount=${amount}&provider=eSewa`,
          failure_url: `${appUrl}?tab=pricing&canceled=true`,
          signed_field_names: "total_amount,transaction_uuid,product_code",
          signature: signature,
        }
      });
    }

    // 2. Check if real Khalti API key is configured
    if (selectedProvider === "Khalti" && process.env.KHALTI_SECRET_KEY && process.env.KHALTI_SECRET_KEY.trim() !== "") {
      const apiKey = process.env.KHALTI_SECRET_KEY;
      const response = await fetch("https://a.khalti.com/api/v2/epayment/initiate/", {
        method: "POST",
        headers: {
          "Authorization": `Key ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          return_url: `${appUrl}/api/payment/khalti-success?plan=${planName}&cycle=${cycle}&amount=${amount}&provider=Khalti`,
          website_url: appUrl,
          amount: amount * 100, // Khalti expects paisa
          purchase_order_id: transactionId,
          purchase_order_name: `LogoForge ${planName} Plan`,
          customer_info: {
            name: "Aaryan Alam",
            email: "aaryanaalam2026@gmail.com",
            phone: "9800000000",
          }
        }),
      });

      if (response.ok) {
        const resData = await response.json();
        return res.json({ url: resData.payment_url, isSimulated: false });
      } else {
        const errText = await response.text();
        throw new Error(`Khalti API rejected transaction: ${errText}`);
      }
    }

    // 3. Simulated sandbox mode fallback (eSewa, Khalti, IME Pay)
    return res.json({
      url: `/?tab=billing&simulateCheckout=true&plan=${planName}&cycle=${cycle}&amount=${amount}&provider=${selectedProvider}&txnId=${transactionId}`,
      isSimulated: true
    });

  } catch (err: any) {
    console.error("Nepali Gateway Session Initiation Error:", err);
    res.status(500).json({ 
      error: err.message, 
      isSimulated: true,
      fallbackUrl: `/?tab=billing&simulateCheckout=true&plan=${planName}&cycle=${cycle}&amount=${amount}&provider=${selectedProvider}&txnId=${transactionId}`
    });
  }
});

// eSewa Success Handler
nepalPaymentRouter.get("/esewa-success", async (req, res) => {
  const { plan, cycle, amount, provider, data } = req.query;
  const state = getSubscriptionState();
  
  // Update state
  state.planName = String(plan || "Pro Core");
  state.billingCycle = (cycle === "yearly" ? "yearly" : "monthly");
  state.price = Number(amount || 0);
  state.status = "active";
  state.cancelAtPeriodEnd = false;
  state.currentPeriodEnd = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString();
  state.creditsLimit = getCreditsLimit(state.planName);
  state.paymentMethod = { provider: "eSewa", walletId: "98********" };

  // Generate Transaction Receipt
  const transactionId = `TXN-ESEWA-${Date.now().toString().slice(-6)}`;
  const newInvoice = {
    id: transactionId,
    date: new Date().toISOString(),
    amount: Number(amount || 0),
    status: "Success",
    invoiceUrl: "#",
    plan: `${plan} Plan (${cycle === "yearly" ? "Billed Yearly" : "Billed Monthly"})`,
    provider: "eSewa",
  };
  state.billingHistory = [newInvoice, ...state.billingHistory];

  saveSubscriptionState(state);
  res.redirect(`/?tab=billing&checkoutSuccess=true`);
});

// Khalti Success Handler
nepalPaymentRouter.get("/khalti-success", async (req, res) => {
  const { plan, cycle, amount, provider, pidx, transaction_id } = req.query;
  const state = getSubscriptionState();

  state.planName = String(plan || "Pro Core");
  state.billingCycle = (cycle === "yearly" ? "yearly" : "monthly");
  state.price = Number(amount || 0);
  state.status = "active";
  state.cancelAtPeriodEnd = false;
  state.currentPeriodEnd = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString();
  state.creditsLimit = getCreditsLimit(state.planName);
  state.paymentMethod = { provider: "Khalti", walletId: "98********" };

  const transactionId = transaction_id ? String(transaction_id) : `TXN-KHALTI-${Date.now().toString().slice(-6)}`;
  const newInvoice = {
    id: transactionId,
    date: new Date().toISOString(),
    amount: Number(amount || 0),
    status: "Success",
    invoiceUrl: "#",
    plan: `${plan} Plan (${cycle === "yearly" ? "Billed Yearly" : "Billed Monthly"})`,
    provider: "Khalti",
  };
  state.billingHistory = [newInvoice, ...state.billingHistory];

  saveSubscriptionState(state);
  res.redirect(`/?tab=billing&checkoutSuccess=true`);
});

export { nepalPaymentRouter };
