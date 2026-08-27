export interface ChatUserDto {
    fullName: string,
    email: string,
    mobileNumber: string
    password: string,
}

export interface LoginUserDto {
    identity: string,
    password: string
}