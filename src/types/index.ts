import { Request } from 'express';
import { Document } from 'mongoose';
import { z } from 'zod';

export enum Role {
    ADMIN = 'admin',
    USER = 'user',

}

export interface IUser {
    name: string;
    email: string;
    password: string;
    role: Role;
    age: number;
    createdAt?: Date;
    updatedAt?: Date;
}

export interface IUserDocument extends IUser, Document { }

export interface IPost {
    title: string;
    content: string;
    userId: string | IUser;
    createdAt?: Date;
    updatedAt?: Date;
}

export interface IPostDocument extends IPost, Document { }

export interface IParamsWithId {
    id: string;
}


export interface IGenralSchema {
    body?: z.ZodSchema;
    params?: z.ZodSchema;
    query?: z.ZodSchema;
}

export interface ITokenPayload {
    userId: string;
    role: Role;
}


export interface IAuthRequest extends Request {
    user?: ITokenPayload
}