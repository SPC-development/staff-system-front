export interface CreateClientRequest {
    name: string;
    classification: 'individual' | 'company';
    country: string;
    identityNo: string;
    preCooperation: 'yes' | 'no';
    image?: string;
}

export interface UpdateClientRequest {
    name?: string;
    classification?: 'individual' | 'company';
    country?: string;
    identityNo?: string;
    preCooperation?: 'yes' | 'no';
    image?: string;
}
