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
  description: string;
  techs?: ReadonlyArray<Tech>;
  screenshots: ReadonlyArray<string>;
  createdAt: Date;
  updatedAt: Date;
}

export interface Tech {
  id: number;
  name: string;
  samples?: ReadonlyArray<Sample>;
}

export interface Admin {
  username: string;
  password: string;
}