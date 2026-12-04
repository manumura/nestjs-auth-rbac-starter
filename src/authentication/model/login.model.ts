import { ApiProperty } from '@nestjs/swagger';

export class LoginModel {
  @ApiProperty()
  accessToken: string;

  @ApiProperty()
  refreshToken: string;

  @ApiProperty()
  idToken: string;

  @ApiProperty()
  accessTokenExpiresAt: Date;
}
