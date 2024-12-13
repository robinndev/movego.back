export class CreateUserDto {
  id: string;
  name: string;
  email: string;
  nickname: string;
  bio?: string;
  photo?: string;
  status_id: number;
}
