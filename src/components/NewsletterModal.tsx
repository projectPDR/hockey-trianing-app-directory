import { useState } from "react";
import { useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { Id } from "../../convex/_generated/dataModel";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface NewsletterModalProps {
  isOpen: boolean;
  onClose: () => void;
  destinationUrl: string;
  destinationType: "website" | "ios" | "android";
  appId: Id<"apps">;
  appTitle: string;
}

export default function NewsletterModal({
  isOpen,
  onClose,
  destinationUrl,
  destinationType,
  appId,
  appTitle,
}: NewsletterModalProps) {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const signupNewsletter = useMutation(api.newsletter.signupNewsletter);

  if (!isOpen) return null;

  const getDestinationText = () => {
    switch (destinationType) {
      case "website":
        return "visit the app's website";
      case "ios":
        return "download the app from the App Store";
      case "android":
        return "download the app from Google Play";
    }
  };

  const getSignupSource = () => {
    switch (destinationType) {
      case "website":
        return "website_visit";
      case "ios":
        return "app_download_ios";
      case "android":
        return "app_download_android";
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsSubmitting(true);
    try {
      await signupNewsletter({
        email,
        signupSource: getSignupSource(),
        appId,
        appTitle,
      });

      // Open destination in new tab
      window.open(destinationUrl, "_blank");

      // Close modal
      setEmail("");
      onClose();
    } catch (error) {
      console.error("Error signing up:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleNoThanks = () => {
    // Open destination in new tab
    window.open(destinationUrl, "_blank");

    // Close modal
    setEmail("");
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
            <svg
              className="w-8 h-8 text-primary"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 10V3L4 14h7v7l9-11h-7z"
              />
            </svg>
          </div>
          <DialogTitle className="text-center text-2xl">
            You're on your way!
          </DialogTitle>
          <DialogDescription className="text-center">
            We're about to send you off to{" "}
            <span className="font-semibold">{getDestinationText()}</span>.
          </DialogDescription>
        </DialogHeader>

        <div className="bg-accent/50 rounded-lg p-4 mb-4">
          <h3 className="font-semibold mb-2">But before you go...</h3>
          <p className="text-sm text-muted-foreground">
            Join our newsletter for the latest updates on hockey training tech,
            new app releases, exclusive reviews, and pro tips to elevate your game!
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your.email@example.com"
            disabled={isSubmitting}
          />

          <Button
            type="submit"
            disabled={!email || isSubmitting}
            className="w-full"
            size="lg"
          >
            {isSubmitting ? "Subscribing..." : "Subscribe & Continue"}
          </Button>
        </form>

        <Button
          variant="ghost"
          onClick={handleNoThanks}
          className="w-full"
        >
          No thanks, just take me there
        </Button>

        <p className="text-xs text-muted-foreground text-center mt-2">
          We respect your privacy. Unsubscribe anytime.
        </p>
      </DialogContent>
    </Dialog>
  );
}
