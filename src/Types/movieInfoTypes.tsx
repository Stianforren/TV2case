export type MovieInformation = {
    page_type: string;
    track_screenname: string;
    t: MovieInfoT;
    layout: string;
    player: Player;
    details: Details; 
    trailer: object[];
    calls_to_action: object[];
    related: object[];
}

export type Player = {
    content_id: string;
    title: string;
    asset_id: string;
    url: string;
    play_button_text: string;
    live: boolean;
    live_time: string;
    image: Src;
}
export type Src = {
    src: string;
}

export type Details = {
    type: string;
    description : string;
    metainfo: MetaInfo[]
    downloadable: string;
    cast_and_crew: object[];
    asset_id: string;
    availability: object[];
    share_url: string;
    available_to: string;
    content_id: string;
    title: string;
    url: string;
    image: Src[];
}
export type MetaInfo = {
    text? : string;
    type? : string;
    alt_text? : string;
    value?: string;
}

export type MovieInfoT = {
    c: string;
    title: string;
    content_id: string;
    page_type: string;
}