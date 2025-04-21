import { OnboardingCard } from "@/components/sections/onboarding-card"
import { siteConfig } from "@/config/siteConfig"
import {
    PurchaseDownloadMockup,
    CustomizeEditMockup,
    CreateRepoPushMockup,
    HostVercelMockup,
} from "@/components/mockups/mocks"
import TemplatesMock from "@/components/mockups/illustrations";

export default function OnboardingSection() {
    const { onboarding } = siteConfig.home.sections;
    const mockupComponents = [
        <TemplatesMock key="signup" />,
        <PurchaseDownloadMockup key="payment" />,
        <CustomizeEditMockup key="modify" />,
        <CreateRepoPushMockup key="cli" />,
        <HostVercelMockup key="vercel" />,
    ]

    return (
        <div id="onboarding" className="px-4 md:px-6 lg:px-8 flex flex-col gap-y-10 items-center justify-center text-text-color">
            <div>
                <h2 className="text-5xl font-bold mb-4 max-sm:text-3xl text-heading-color text-center leading-[55px]">
                    {onboarding.firstHeadline} <br /> {onboarding.secondHeadline}
                </h2>
                <p className="text-lg text-center text-subtext-color mt-2">
                    {onboarding.tagline}
                </p>
            </div>
            <div className="mx-auto max-w-7xl gap-6 grid lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 justify-items-center ">
                {onboarding.steps.map((step, index) => (
                    <OnboardingCard
                        key={index}
                        i={index}
                        title={step.title}
                        description={step.description}
                        mockup={mockupComponents[index]}
                        className={index === onboarding.steps.length - 1 ? "max-w-full max-sm:max-w-[350px] col-span-2" : "col-span-1 max-sm:col-span-2"}
                    />
                ))}
            </div>
        </div>
    )
}
