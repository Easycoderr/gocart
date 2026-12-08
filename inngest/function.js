import prismaConfig from "@/prisma.config";
import { inngest } from "./client";

export const syncUserCreation = inngest.createFunction(
  {
    id: "stnc-user-create",
    triggers: { event: "clerk/user.created" },
  },

  async ({ event, step }) => {
    const { data } = event;
    await prismaConfig.user.create({
      data: {
        id: data.id,
        email: data.email_addresses[0].email_address,
        name: `${data.first_name} ${data.last_name}`,
        image: data.image_url,
      },
    });
  },
);

export const syncUserUpdation = inngest.createFunction(
  {
    id: "stnc-user-update",
    triggers: { event: "clerk/user.updated" },
  },

  async ({ event, step }) => {
    const { data } = event;
    await prisma.user.update({
      where: { id: data.id },
      data: {
        id: data.id,
        email: data.email_addresses[0].email_address,
        name: `${data.first_name} ${data.last_name}`,
        image: data.image_url,
      },
    });
  },
);

export const syncUserDeletion = inngest.createFunction(
  {
    id: "stnc-user-delete",
    triggers: { event: "clerk/user.deleted" },
  },

  async ({ event }) => {
    const { data } = event;
    await prisma.user.delete({
      where: { id: data.id },
    });
  },
);
