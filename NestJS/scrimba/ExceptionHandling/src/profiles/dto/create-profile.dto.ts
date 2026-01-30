import { IsString, Length } from "class-validator";
export class CreateProfileDto {
    @IsString()
    @Length(3, 100)     // min-characters -> 3 max-characters -> 100
    name:string;

    @IsString()
    description:string;
}