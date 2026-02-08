import { z } from "zod";

export const HungryCard = {
  name: "HungryCard",

  description:
    "Use this component when the user expresses hunger or asks for food suggestions",

  propsSchema: z.object({
    food: z.string().describe("Suggested food"),
    reason: z.string().describe("Why this food is suggested"),
  }),

  render: ({ food, reason }: { food: string; reason: string }) => {
    return (
      <div
        style={{
          border: "1px solid #f59e0b",
          background: "#fff7ed",
          padding: 16,
          borderRadius: 12,
          marginTop: 12,
          boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
        }}
      >
        <h3 style={{ margin: 0 }}>🍽 Hungry?</h3>
        <p><b>Try:</b> {food}</p>
        <p style={{ color: "#555" }}>{reason}</p>
      </div>
    );
  },
};
