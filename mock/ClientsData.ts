<<<<<<< HEAD
import { Client } from "@/interfaces/Clients";

export const MOCK_CLIENTS: Client[] = [
    {
        id: "1",
        name: "Omar Sebah",
        classification: "individual",
        totalProjects: 10,
        country: "palestine",
        identityNo: "40045823",
        preCooperation: "yes",
    },
    {
        id: "2",
        name: "Omar Sebah",
        classification: "individual",
        totalProjects: 19,
        country: "palestine",
        identityNo: "40045823",
        preCooperation: "no",
    },
    {
        id: "3",
        name: "Omar Sebah",
        classification: "individual",
        totalProjects: 15,
        country: "palestine",
        identityNo: "40045823",
        preCooperation: "no",
    },
    {
        id: "4",
        name: "Omar Sebah",
        classification: "individual",
        totalProjects: 7,
        country: "palestine",
        identityNo: "40045823",
        preCooperation: "no",
    },
    {
        id: "5",
        name: "Omar Sebah",
        classification: "individual",
        totalProjects: 20,
        country: "palestine",
        identityNo: "40045823",
        preCooperation: "no",
    },
    {
        id: "6",
        name: "Omar Sebah",
        classification: "individual",
        totalProjects: 5,
        country: "palestine",
        identityNo: "40045823",
        preCooperation: "no",
    },
    {
        id: "7",
        name: "Omar Sebah",
        classification: "individual",
        totalProjects: 10,
        country: "palestine",
        identityNo: "40045823",
        preCooperation: "no",
    },
    {
        id: "8",
        name: "Omar Sebah",
        classification: "individual",
        totalProjects: 12,
        country: "palestine",
        identityNo: "40045823",
        preCooperation: "no",
    },
    {
        id: "9",
        name: "Omar Sebah",
        classification: "individual",
        totalProjects: 12,
        country: "palestine",
        identityNo: "40045823",
        preCooperation: "no",
    },
];


export const EXTENDED_MOCK_CLIENTS: Client[] = Array.from({ length: 10 }, (_, i) => ({
    ...MOCK_CLIENTS[i % 2],
    id: (i + 1).toString(),
=======
import { Client } from "@/interfaces/Clients";

export const MOCK_CLIENTS: Client[] = [
    {
        id: "1",
        name: "Omar Sebah",
        classification: "individual",
        totalProjects: 10,
        country: "palestine",
        identityNo: "40045823",
        preCooperation: "yes",
    },
    {
        id: "2",
        name: "Omar Sebah",
        classification: "individual",
        totalProjects: 19,
        country: "palestine",
        identityNo: "40045823",
        preCooperation: "no",
    },
    {
        id: "3",
        name: "Omar Sebah",
        classification: "individual",
        totalProjects: 15,
        country: "palestine",
        identityNo: "40045823",
        preCooperation: "no",
    },
    {
        id: "4",
        name: "Omar Sebah",
        classification: "individual",
        totalProjects: 7,
        country: "palestine",
        identityNo: "40045823",
        preCooperation: "no",
    },
    {
        id: "5",
        name: "Omar Sebah",
        classification: "individual",
        totalProjects: 20,
        country: "palestine",
        identityNo: "40045823",
        preCooperation: "no",
    },
    {
        id: "6",
        name: "Omar Sebah",
        classification: "individual",
        totalProjects: 5,
        country: "palestine",
        identityNo: "40045823",
        preCooperation: "no",
    },
    {
        id: "7",
        name: "Omar Sebah",
        classification: "individual",
        totalProjects: 10,
        country: "palestine",
        identityNo: "40045823",
        preCooperation: "no",
    },
    {
        id: "8",
        name: "Omar Sebah",
        classification: "individual",
        totalProjects: 12,
        country: "palestine",
        identityNo: "40045823",
        preCooperation: "no",
    },
    {
        id: "9",
        name: "Omar Sebah",
        classification: "individual",
        totalProjects: 12,
        country: "palestine",
        identityNo: "40045823",
        preCooperation: "no",
    },
];


export const EXTENDED_MOCK_CLIENTS: Client[] = Array.from({ length: 10 }, (_, i) => ({
    ...MOCK_CLIENTS[i % 2],
    id: (i + 1).toString(),
>>>>>>> company/develop
}));