import { SiMdx, SiSendgrid, SiFigma } from "react-icons/si";
import { TbBrandNextjs, TbBrandReact, TbBrandTailwind, TbBrandTypescript, TbBrandSupabase, TbBrandStripe, TbBrandVercel, TbBrandFramerMotion } from "react-icons/tb";

export const getIcon = (name: string, i: number) => {
    switch (name.toLowerCase()) {
        case "nextjs":
            return <TbBrandNextjs key={i} size={22} />;
        case "react":
            return <TbBrandReact key={i} size={22} />;
        case "tailwind":
            return <TbBrandTailwind key={i} size={22} />;
        case "typescript":
            return <TbBrandTypescript key={i} size={22} />;
        case "mdx":
            return <SiMdx key={i} size={22} />;
        case "framer-motion":
            return <TbBrandFramerMotion key={i} size={22} />;
        case "supabase":
            return <TbBrandSupabase key={i} size={22} />;
        case "stripe":
            return <TbBrandStripe key={i} size={22} />;
        case "sendgrid":
            return <SiSendgrid key={i} size={22} />;
        case "vercel":
            return <TbBrandVercel key={i} size={22} />;
        case "figma":
            return <SiFigma key={i} size={22} />;
        default:
            return null;
    }
}
