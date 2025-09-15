export type v4 = {
  layout: string;
  feeds: Feeds[];
}

export type Feeds = {
  content: content[];
  experiments: object[];
  id: string;
  self_uri: string;
  size: number;
  start: number;
  styles: styles;
  t: t; 
  title: string;
  total: number;
  tracking_info: string;
  type: string;
};

export type styles = {
  layout: layout;
  theme: themeName; 
}
export type layout = {
  aspect: string;
  name: string;
  text: string;
}
export type themeName = {
  name : string;
}

export type t = {
  c : c; 
}
export type c = {
  c : string;
}

export type content = {
  autoplay: boolean;
  content_id: string;
  description: string;
  downloadable: boolean;
  gpid: string;
  image : image;
  labels: labels[];
  t : t;
  title: string;
  url: string;
}

export type labels = { 
  text: string;
  type: string;
}

export type image = {
  src : string;
}