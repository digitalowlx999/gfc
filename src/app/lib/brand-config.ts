import {
    Apple, Monitor, ShoppingCart, CreditCard, Gift, ShoppingBag, Globe,
    Gamepad, Zap, Music, Tv2, Package, Smartphone, Coffee, Shirt
} from "lucide-react";

export interface BrandConfig {
    id: string;
    name: string;
    icon: any;
    logoUrl?: string;
    color: string;
    requiresPhoto?: boolean;
    fields: {
        name: string;
        label: string;
        placeholder: string;
        type: "text" | "number" | "password";
        minLength?: number;
        maxLength?: number;
    }[];
}

export const BRANDS: BrandConfig[] = [
    {
        id: "apple",
        name: "Apple Gift Card",
        icon: Apple,
        logoUrl: "https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg",
        color: "from-gray-100 to-gray-400",
        requiresPhoto: true,
        fields: [{ name: "code", label: "Card Code", placeholder: "X-XXXX-XXXX-XXXX", type: "text", minLength: 16 }]
    },
    {
        id: "steam",
        name: "Steam Wallet",
        icon: Monitor,
        logoUrl: "https://upload.wikimedia.org/wikipedia/commons/8/83/Steam_icon_logo.svg",
        color: "from-blue-600 to-slate-900",
        requiresPhoto: true,
        fields: [{ name: "code", label: "Wallet Code", placeholder: "XXXXX-XXXXX-XXXXX", type: "text", minLength: 15 }]
    },
    {
        id: "google-play",
        name: "Google Play",
        icon: ShoppingBag,
        logoUrl: "https://upload.wikimedia.org/wikipedia/commons/7/7a/Google_Play_2022_logo.svg",
        color: "from-emerald-400 to-blue-500",
        requiresPhoto: true,
        fields: [{ name: "code", label: "Redeem Code", placeholder: "XXXX XXXX XXXX XXXX", type: "text", minLength: 16 }]
    },
    {
        id: "sephora",
        name: "Sephora",
        icon: ShoppingBag,
        logoUrl: "https://upload.wikimedia.org/wikipedia/commons/2/21/Sephora_logo.svg",
        color: "from-pink-500 to-black",
        requiresPhoto: true,
        fields: [
            { name: "number", label: "Card Number", placeholder: "Enter 16 digits", type: "text", minLength: 16, maxLength: 16 },
            { name: "pin", label: "PIN", placeholder: "8 digits", type: "text", minLength: 8, maxLength: 8 }
        ]
    },
    {
        id: "nike",
        name: "Nike",
        icon: Zap,
        logoUrl: "https://upload.wikimedia.org/wikipedia/commons/a/a6/Logo_NIKE.svg",
        color: "from-orange-500 to-orange-700",
        requiresPhoto: true,
        fields: [
            { name: "number", label: "Card Number", placeholder: "Enter Card Number", type: "text" },
            { name: "pin", label: "PIN", placeholder: "Enter PIN", type: "text" }
        ]
    },
    {
        id: "roblox",
        name: "Roblox",
        icon: Gamepad,
        logoUrl: "https://upload.wikimedia.org/wikipedia/commons/3/3a/Roblox_player_icon_black.svg",
        color: "from-red-600 to-gray-900",
        requiresPhoto: true,
        fields: [{ name: "code", label: "PIN Code", placeholder: "Enter Roblox PIN", type: "text" }]
    },
    {
        id: "vanilla-visa",
        name: "Vanilla Visa",
        icon: CreditCard,
        logoUrl: "https://upload.wikimedia.org/wikipedia/commons/2/2c/Visa_acceptance_logo_%282015_onwards%29.svg",
        color: "from-slate-700 to-slate-500",
        requiresPhoto: true,
        fields: [
            { name: "number", label: "Card Number", placeholder: "4000 0000 0000 0000", type: "text", minLength: 16, maxLength: 16 },
            { name: "expiry", label: "Expiry (MM/YY)", placeholder: "MM/YY", type: "text", minLength: 5, maxLength: 5 },
            { name: "cvv", label: "CVV", placeholder: "XXX", type: "text", minLength: 3, maxLength: 3 }
        ]
    },
    {
        id: "ebay",
        name: "eBay",
        icon: ShoppingCart,
        logoUrl: "https://upload.wikimedia.org/wikipedia/commons/1/1b/EBay_logo.svg",
        color: "from-blue-500 via-red-500 to-yellow-500",
        requiresPhoto: true,
        fields: [{ name: "code", label: "Redeem Code", placeholder: "13-digit code", type: "text", minLength: 13, maxLength: 13 }]
    },
    {
        id: "amazon",
        name: "Amazon",
        icon: ShoppingBag,
        logoUrl: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg",
        color: "from-orange-400 to-slate-800",
        requiresPhoto: true,
        fields: [{ name: "code", label: "Claim Code", placeholder: "XXXX-XXXXXX-XXXXX", type: "text", minLength: 14 }]
    },
    {
        id: "nordstrom",
        name: "Nordstrom",
        icon: ShoppingBag,
        logoUrl: "https://static.cdnlogo.com/logos/n/13/nordstrom.svg",
        color: "from-black to-gray-600",
        requiresPhoto: true,
        fields: [
            { name: "number", label: "Card Number", placeholder: "Enter Card Number", type: "text" },
            { name: "pin", label: "Access Code", placeholder: "Enter PIN", type: "text" }
        ]
    },
    {
        id: "target",
        name: "Target",
        icon: Package,
        logoUrl: "https://www.vectorlogo.zone/logos/target/target-icon.svg",
        color: "from-red-600 to-white",
        requiresPhoto: true,
        fields: [
            { name: "number", label: "Card Number", placeholder: "Enter Card Number", type: "text" },
            { name: "pin", label: "Access Code", placeholder: "Enter PIN", type: "text" }
        ]
    },
    {
        id: "best-buy",
        name: "Best Buy",
        icon: Package,
        logoUrl: "https://upload.wikimedia.org/wikipedia/commons/f/f5/Best_Buy_Logo.svg",
        color: "from-blue-700 to-yellow-400",
        requiresPhoto: true,
        fields: [
            { name: "number", label: "Card Number", placeholder: "Enter Card Number", type: "text" },
            { name: "pin", label: "PIN", placeholder: "Enter PIN", type: "text" }
        ]
    },
    {
        id: "playstation",
        name: "PlayStation",
        icon: Gamepad,
        logoUrl: "https://upload.wikimedia.org/wikipedia/commons/0/00/PlayStation_logo.svg",
        color: "from-blue-600 to-white",
        requiresPhoto: true,
        fields: [{ name: "code", label: "Redeem Code", placeholder: "12-character code", type: "text", minLength: 12, maxLength: 12 }]
    },
    {
        id: "xbox",
        name: "Xbox",
        icon: Gamepad,
        logoUrl: "https://static.cdnlogo.com/logos/x/1/xbox.svg",
        color: "from-green-600 to-black",
        requiresPhoto: true,
        fields: [{ name: "code", label: "Redeem Code", placeholder: "25-character code", type: "text", minLength: 25, maxLength: 25 }]
    },
    {
        id: "itunes",
        name: "iTunes",
        icon: Music,
        logoUrl: "https://upload.wikimedia.org/wikipedia/commons/d/df/ITunes_logo.svg",
        color: "from-purple-500 to-pink-500",
        requiresPhoto: true,
        fields: [{ name: "code", label: "Code", placeholder: "Enter iTunes Code", type: "text" }]
    },
    {
        id: "starbucks",
        name: "Starbucks",
        icon: Coffee,
        logoUrl: "https://upload.wikimedia.org/wikipedia/en/d/d3/Starbucks_Corporation_Logo_2011.svg",
        color: "from-green-800 to-white",
        requiresPhoto: true,
        fields: [
            { name: "number", label: "Card Number", placeholder: "Enter 16 digits", type: "text" },
            { name: "pin", label: "Security Code", placeholder: "8 digits", type: "text" }
        ]
    }
];
