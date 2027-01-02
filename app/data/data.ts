import {
  Brain,
  Users,
  Upload,
  ShieldPlus,
  Sparkle,
  MessageCircle,
} from "lucide-react";
import { Titillium_Web } from "next/font/google";
import type { AnalysisType } from "@/types";

export const features = [
  {
    icon: Brain,
    title: "AI-Powered Insights",
    Description:
      "Harness the power of artificial intelligence to gain deep insights into your data. Our AI algorithms analyze patterns and trends, providing you with actionable recommendations to drive informed decision-making.",
  },
  {
    icon: Users,
    title: "User-Friendly Interface",
    Description:
      "Our platform is designed with a user-friendly interface that makes it easy for anyone to navigate and utilize its features. Whether you're a beginner or an experienced user, you'll find our tools intuitive and accessible.",
  },
  {
    icon: Upload,
    title: "Easy File Upload",
    Description:
      "Upload files with ease using our intuitive file upload feature. Support for various file types ensures seamless integration into your workflow.",
  },
  {
    icon: ShieldPlus,
    title: "Enhanced Security",
    Description:
      "Protect your data with our robust security measures. Our platform employs industry-standard encryption and security protocols to ensure your information remains safe and secure.",
  },
];

export const steps = [
  "Sign up for the free account",
  "create an organization",
  "Upload your documents",
  "Get an AI Analysis instantly",
];

export const allowedTypes = [
  "text/plain",
  "application/pdf",
  "application/msword",
  "text/markdown",
];

export const analysisTypes: {
  value: AnalysisType;
  label: string;
  description: string;
  icon: React.ComponentType<any>;
}[] = [
  {
    value: "summary",
    label: "Summary",
    description:
      "Create a clear, concise overview of the document's main ideas and key points.",
    icon: Sparkle,
  },
  {
    value: "sentiment",
    label: "Sentiment",
    description:
      "Analyze the document's emotional tone and identify positive, negative, or neutral sentiment.",
    icon: Sparkle,
  },
  {
    value: "qa",
    label: "Q&A",
    description:
      "Generate relevant questions and answers based on the document's content.",
    icon: MessageCircle,
  },
  {
    value: "entities",
    label: "Entities",
    description:
      "Identify and extract names, organizations, locations, dates, and other important entities.",
    icon: MessageCircle,
  },
  {
    value: "extract",
    label: "Extract",
    description:
      "Extract the document's key data, facts, and structured information for easy reuse.",
    icon: MessageCircle,
  },
];
