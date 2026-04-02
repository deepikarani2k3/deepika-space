declare namespace NodeJS {
  interface ProcessEnv {
    PORT?: string;
    CORS_ORIGIN?: string;
    MONGODB_URI?: string;
    OPENAI_API_KEY?: string;
    OPENAI_MODEL?: string;
  }
}

declare namespace Express {
  namespace Multer {
    interface File {
      buffer: Buffer;
      mimetype: string;
      originalname: string;
      size: number;
    }
  }
}
