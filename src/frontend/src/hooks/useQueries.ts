import { useActor } from "@/hooks/useActor";
import { useMutation } from "@tanstack/react-query";

interface ContactFormParams {
  name: string;
  phone: string;
  message: string;
}

export function useSubmitContactForm() {
  const { actor } = useActor();

  return useMutation({
    mutationFn: async (params: ContactFormParams) => {
      if (!actor) throw new Error("Backend not connected. Please try again.");
      await actor.submitContactForm(params.name, params.phone, params.message);
    },
  });
}
