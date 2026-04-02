import { IsEmail, IsNotEmpty, IsString, MaxLength, MinLength } from "class-validator";

export class ContactDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(80)
  name!: string;

  @IsEmail()
  email!: string;

  @IsString()
  @MinLength(10)
  @MaxLength(1200)
  message!: string;
}
