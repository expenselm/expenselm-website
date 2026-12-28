import { IPricing } from "@/types";

// Keep in sync with subscription_plan_config_map in expai-backend (common/models/subscription.py).
// Only receipt extraction (photos and emailed receipts) is metered; expenses are unlimited on every plan.
export const tiers: IPricing[] = [
    {
        name: 'Free',
        price: 'Free',
        features: [
            '300 receipt extractions per month (photos and emails)',
            'Unlimited expenses',
            'MCP server: use ExpenseLM from your AI assistant',
        ],
    },
    {
        name: 'Basic',
        price: 5,
        features: [
            '2,000 receipt extractions per month (photos and emails)',
            'Unlimited expenses',
            'MCP server: use ExpenseLM from your AI assistant',
            'Email support',
        ],
    },
]
