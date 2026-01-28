import { Card, CardContent } from "@/components/ui/card";
import { Wallet, PieChart, Target, Bell } from "lucide-react";


const features = [
    {
        icon: Wallet,
        title: "Expense Tracking",
        description:
            "Automatically categorize and track every transaction. Get a clear picture of where your money goes each month.",
    },
    {
        icon: PieChart,
        title: "Budget Management",
        description:
            "Create custom budgets for different categories and monitor your spending in real-time with visual insights.",
    },
    {
        icon: Target,
        title: "Financial Goals",
        description:
            "Set savings goals and track your progress. Whether it's an emergency fund or a dream vacation, we help you get there.",
    },
    {
        icon: Bell,
        title: "Smart Alerts",
        description:
            "Receive intelligent notifications about unusual spending, upcoming bills, and budget milestones.",
    },
];

const FeaturesSection = () => {
    return (
        <section className="bg-background py-20 lg:py-28">
            <div className="container mx-auto px-4">
                {/* Section header */}
                <div className="mx-auto mb-16 max-w-2xl text-center">
                    <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                        Everything You Need to Manage Money
                    </h2>
                    <p className="text-lg text-muted-foreground">
                        Powerful features designed to give you complete control over your finances
                    </p>
                </div>

                {/* Features grid */}
                <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 sm:grid-cols-2 lg:gap-8">
                    {features.map((feature, index) => (
                        <Card
                            key={feature.title}
                            className="group border-border/50 bg-card shadow-card transition-all duration-300 hover:shadow-card-hover hover:border-primary/20 animate-fade-in"
                            style={{ animationDelay: `${index * 0.1}s` }}
                        >
                            <CardContent className="p-6 lg:p-8">
                                {/* Icon container */}
                                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-accent text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                                    <feature.icon className="h-6 w-6" />
                                </div>

                                {/* Feature title */}
                                <h3 className="mb-2 text-xl font-semibold text-foreground">
                                    {feature.title}
                                </h3>

                                {/* Feature description */}
                                <p className="text-muted-foreground leading-relaxed">
                                    {feature.description}
                                </p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FeaturesSection;