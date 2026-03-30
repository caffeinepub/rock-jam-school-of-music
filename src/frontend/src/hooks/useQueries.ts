import { useMutation } from "@tanstack/react-query";
import { useActor } from "./useActor";

export function useSubmitContact() {
  const { actor } = useActor();
  return useMutation({
    mutationFn: async ({
      name,
      phone,
      instrument,
      message,
    }: {
      name: string;
      phone: string;
      instrument: string;
      message: string;
    }) => {
      if (!actor) throw new Error("Not connected");
      return actor.submitContact(name, phone, instrument, message);
    },
  });
}
