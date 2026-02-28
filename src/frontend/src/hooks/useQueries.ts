import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { Stats } from "../backend.d";
import { useActor } from "./useActor";

export function useGetStats() {
  const { actor, isFetching } = useActor();
  return useQuery<Stats>({
    queryKey: ["stats"],
    queryFn: async () => {
      if (!actor) {
        return {
          subscriberCount: BigInt(100000),
          milestones: [
            {
              reached: true,
              description: "First 1K Subscribers",
              target: BigInt(1000),
            },
            {
              reached: true,
              description: "10K Milestone",
              target: BigInt(10000),
            },
            {
              reached: true,
              description: "100K YouTube Goal",
              target: BigInt(100000),
            },
            {
              reached: false,
              description: "1 Million Target",
              target: BigInt(1000000),
            },
          ],
        };
      }
      return actor.getStats();
    },
    enabled: !isFetching,
  });
}

export function useSubmitContact() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      name,
      email,
      message,
    }: {
      name: string;
      email: string;
      message: string;
    }) => {
      if (!actor) throw new Error("No actor");
      return actor.submitContact(name, email, message);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["contacts"] });
    },
  });
}
