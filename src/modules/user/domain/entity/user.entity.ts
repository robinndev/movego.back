export class Profile {
  constructor(
    public id: string,
    public name: string,
    public email: string,
    public nickname: string,
    public status_id: number,
    public bio?: string,
    public photo?: string,
    public created_at?: Date,
    public updated_at?: Date,
  ) {}

  // updateProfile(name: string, bio?: string): void {
  //   if (!name.trim()) throw new Error('Name cannot be empty');
  //   this.name = name;
  //   this.bio = bio;
  // }
}
