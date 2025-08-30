export interface AuthRequestDto {
  data: { type: 'auth'; attributes: { username: string; password: string } };
}

export interface AuthResponseDto {
  data: { type: 'auth'; attributes: { token: string } };
}
