import { IsNotEmpty, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class RegisterCompanyDto {
  @ApiProperty({ description: 'Token for demo.ox-sys.com' })
  @IsString()
  @IsNotEmpty()
  token: string;
  @ApiProperty({
    description: 'Company subdomain',
    example: 'demo',
  })
  @IsString()
  @IsNotEmpty()
  subdomain: string;
}
