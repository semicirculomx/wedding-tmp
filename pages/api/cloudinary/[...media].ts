import { getServerSession } from "next-auth";
import { createMediaHandler } from "next-tinacms-cloudinary/dist/handlers";
import { NextAuthOptions } from "../tina/[...routes]";

export const config = {
  api: {
    bodyParser: false,
  },
};

export default createMediaHandler({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME ?? "",
  api_key: process.env.CLOUDINARY_API_KEY ?? "",
  api_secret: process.env.CLOUDINARY_API_SECRET ?? "",
  authorized: async (req, res) => {
    try {
      if (process.env.NODE_ENV == "development") {
        return true;
      }

      const session = await getServerSession(req, res, NextAuthOptions);

      return !!session;
    } catch (e) {
      console.error(e);
      return false;
    }
  },
});
