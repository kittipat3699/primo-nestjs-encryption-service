export declare class EncryptDataResultDto {
    data1: string;
    data2: string;
}
export declare class DecryptDataResultDto {
    payload: string;
}
export declare class ApiResponseDto<TData> {
    successful: boolean;
    error_code: string;
    data: TData | null;
}
