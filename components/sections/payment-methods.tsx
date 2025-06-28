import { CreditCard, DollarSign, Smartphone, Wallet, Building2 } from "lucide-react";

const paymentMethods = [
    {
        name: "Credit/Debit Cards",
        icon: CreditCard
    },
    {
        name: "PayPal",
        icon: DollarSign
    },
    {
        name: "Google Pay",
        icon: Smartphone
    },
    {
        name: "Bank Transfers",
        icon: Building2
    },
    {
        name: "UPI",
        icon: Smartphone
    }
];

export function PaymentMethods() {
    return (
        <div className="mt-16 w-full">
            <div className="text-center mb-8">
                <h2 className="text-2xl font-bold mb-2 text-heading-color">
                    Secure Payment Options
                </h2>
                <p className="text-subtext-color">
                    Choose from multiple trusted payment methods
                </p>
            </div>

            {/* Payment Methods Row */}
            <div className="flex flex-wrap justify-center items-center gap-6 md:gap-8 max-w-4xl mx-auto">
                {paymentMethods.map((method, index) => (
                    <div
                        key={index}
                        className="flex items-center space-x-2 text-subtext-color hover:text-heading-color transition-colors duration-200"
                    >
                        <method.icon className="w-5 h-5" />
                        <span className="text-sm font-medium">
                            {method.name}
                        </span>
                    </div>
                ))}
            </div>

            {/* Security badge */}
            <div className="flex items-center justify-center mt-8 space-x-2">
                <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center">
                    <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                </div>
                <span className="text-sm text-subtext-color">
                    256-bit SSL encryption • PCI DSS compliant
                </span>
            </div>
        </div>
    );
}
