import { X } from "lucide-react";
import { Button } from "./button";
import { Dispatch, SetStateAction } from "react";
import { SignInButton } from "@clerk/nextjs";

export default function SignInWarning({ isSignIn, setIsSignIn }: { isSignIn: boolean, setIsSignIn: Dispatch<SetStateAction<boolean>> }) {
    return (
        isSignIn && <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
            <div className="max-w-md p-4 bg-background text-text-color rounded-lg relative gap-4 flex flex-col">
                <X className="w-6 h-6 absolute right-4 cursor-pointer" onClick={() => setIsSignIn(false)} />
                <h3 className="text-lg font-semibold">Sign in to purchase</h3>
                <p className="text-sm">You need to sign in to purchase this template</p>
                <SignInButton>
                    <Button variant="link" className="w-full">Sign in</Button>
                </SignInButton>
            </div>
            <div>
            </div>
        </div>
    );
}
