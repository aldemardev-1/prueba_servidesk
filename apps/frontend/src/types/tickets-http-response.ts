import { CurrentStatus, Priority } from "@/hooks/useTickets";

export interface TicketResponse {
    data:       Data;
    status:     number;
    statusText: string;
    headers:    TicketResponseHeaders;
    config:     Config;
    request:    Request;
}

export interface Config {
    transitional:      Transitional;
    adapter:           string[];
    transformRequest:  null[];
    transformResponse: null[];
    timeout:           number;
    xsrfCookieName:    string;
    xsrfHeaderName:    string;
    maxContentLength:  number;
    maxBodyLength:     number;
    env:               Request;
    headers:           ConfigHeaders;
    method:            string;
    url:               string;
    allowAbsoluteUrls: boolean;
}

export interface Request {
}

export interface ConfigHeaders {
    Accept: string;
}

export interface Transitional {
    silentJSONParsing:   boolean;
    forcedJSONParsing:   boolean;
    clarifyTimeoutError: boolean;
}

export interface Data {
    tickets: Ticket[];
    total:   number;
}

export interface Ticket {
    id:                    string;
    title:                 string;
    requester:             Requester;
    requesterId:           string;
    assignedTo:            null;
    assignedToId:          null;
    category:              Category;
    categoryId:            string;
    currentStatus:         CurrentStatus;
    priority:              Priority;
    dynamicFieldsData:     DynamicFieldsData;
    firstResponseTargetAt: Date;
    resolutionTargetAt:    Date;
    createdAt:             Date;
    updatedAt:             Date;
    version:               number;
}

export interface Category {
    id:          string;
    name:        string;
    description: string;
    isActive:    boolean;
    fields:      Field[];
    slaPolicy:   SlaPolicy;
    slaPolicyId: string;
}

export interface Field {
    id:         string;
    name:       string;
    label:      string;
    type:       string;
    isRequired: boolean;
    metadata:   null;
    categoryId: string;
}

export interface SlaPolicy {
    id:                         string;
    name:                       string;
    firstResponseTargetMinutes: number;
    resolutionTargetMinutes:    number;
}

export interface DynamicFieldsData {
    targetDate:     string;
    businessImpact: string;
}

export interface Requester {
    id:        string;
    firstName: string;
    lastName:  string;
    email:     string;
    role:      string;
}

export interface TicketResponseHeaders {
    "content-length": string;
    "content-type":   string;
}
