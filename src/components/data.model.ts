export interface Post {
  id:        number;
  title:     string;
  content?:   string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Sample {
  id: number;
  name: string;
  url: string;
  thumbnail: string;
  screenshots: ReadonlyArray<string>;
  createdAt: Date;
  updatedAt: Date;
}