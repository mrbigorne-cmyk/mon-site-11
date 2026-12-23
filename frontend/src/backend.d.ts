import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface NoRealisationsContent {
    description: string;
    images: Array<ImageMetaData>;
}
export interface ImageMetaData {
    id: string;
    url: string;
    name: string;
}
export interface UserProfile {
    name: string;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    deleteImageMetaData(id: string): Promise<void>;
    getAllImagesMetaData(): Promise<Array<ImageMetaData>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getDescription(): Promise<string>;
    getNoRealisationsContent(): Promise<NoRealisationsContent>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    getVisits(): Promise<bigint>;
    incrementVisits(): Promise<void>;
    isCallerAdmin(): Promise<boolean>;
    isNoRealisationsPageVisible(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    saveImageMetaData(image: ImageMetaData): Promise<void>;
    setDescription(description: string): Promise<void>;
    setNoRealisationsPageVisibility(visible: boolean): Promise<boolean>;
    toggleNoRealisationsPageVisibility(): Promise<boolean>;
}
