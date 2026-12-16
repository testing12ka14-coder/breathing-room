import BudgetApp from "@/components/budget-app";

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How do I make a monthly budget?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Start with take-home income, list essential bills and everyday costs, add realistic savings, and adjust flexible spending until the plan is workable.",
      },
    },
    {
      "@type": "Question",
      name: "How much should I keep in an emergency fund?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "There is no single right number. Build toward several months of essential expenses at a pace that fits your household and circumstances.",
      },
    },
    {
      "@type": "Question",
      name: "Can I use a budget when my income changes every month?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Plan around a conservative estimate of reliable income, prioritize essentials and minimum payments, and assign extra income when it arrives.",
      },
    },
    {
      "@type": "Question",
      name: "Does MY MONEY FLOW connect to my bank?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. The planner uses figures you enter manually and does not access bank accounts or initiate payments.",
      },
    },
  ],
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c"),
        }}
      />
      <BudgetApp />
    </>
  );
}