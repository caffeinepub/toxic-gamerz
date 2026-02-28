import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Stats {
    subscriberCount: bigint;
    milestones: Array<Milestone>;
}
export type Time = bigint;
export interface Milestone {
    reached: boolean;
    description: string;
    target: bigint;
}
export interface ContactSubmission {
    name: string;
    email: string;
    message: string;
    timestamp: Time;
}
export interface backendInterface {
    addMilestone(description: string, target: bigint): Promise<void>;
    getContactSubmissions(): Promise<Array<ContactSubmission>>;
    getStats(): Promise<Stats>;
    markMilestoneReached(index: bigint): Promise<void>;
    submitContact(name: string, email: string, message: string): Promise<void>;
    updateStats(subscriberCount: bigint): Promise<void>;
}
