export interface IClients {
    id: string;
    name: string;
    classification: 'individual' | 'company';
    totalProjects: number;
    country: string;
    identityNo: string;
    preCooperation: 'yes' | 'no';
    image?: string;
    action?: string;
}