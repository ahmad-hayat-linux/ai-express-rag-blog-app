import type { Model, Optional } from 'sequelize';

export interface UserAttributes {
  id: string;
  email: string;
  password: string;
  createdAt: Date;
  updatedAt: Date;
}

export type UserCreationAttributes = Optional<UserAttributes, 'id' | 'createdAt' | 'updatedAt'>;

export interface UserInstance extends Model<UserAttributes, UserCreationAttributes>, UserAttributes {
  validPassword: (password: string) => Promise<boolean>;
}

export interface PostAttributes {
  id: string;
  title: string;
  content: string;
  userId: string;
  createdAt: Date;
  updatedAt: Date;
}

export type PostCreationAttributes = Optional<PostAttributes, 'id' | 'createdAt' | 'updatedAt'>;

export interface PostInstance extends Model<PostAttributes, PostCreationAttributes>, PostAttributes {}

export interface AuthTokenPayload {
  id: string;
  email: string;
}

export interface AuthRequestBody {
  email?: string;
  password?: string;
}

export interface CreatePostBody {
  title: string;
  content: string;
  userId: string;
}

export interface UpdatePostBody {
  title?: string;
  content?: string;
}

// A type alias (not an interface) so it is assignable to Express's ParamsDictionary.
export type PostParams = {
  postId: string;
};

export interface AskQuestionBody {
  question?: string;
}

export interface IngestPostData {
  id: string;
  title: string;
  content: string;
}

// A type alias (not an interface) so it satisfies Pinecone's RecordMetadata index signature.
export type ChunkMetadata = {
  postId: string;
  title: string;
  text: string;
};

// A type alias (not an interface) so it satisfies Cohere's ChatDocument index signature.
export type ChatDocument = {
  title: string;
  snippet: string;
};

export interface ChatInput {
  message: string;
  documents?: ChatDocument[];
}

export interface RagAnswer {
  answer: string;
}

declare global {
  namespace Express {
    interface Request {
      user?: AuthTokenPayload;
      post?: PostInstance;
    }
  }
}
