interface Arg {
    value: string
}

export class GetClientSecretsResponse {
    value: string;

    constructor({ value }: Arg) {
        this.value = value;
    }
}