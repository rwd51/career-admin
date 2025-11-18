export interface SettingListResponseList {
    count: number;
    next: string;
    previous?: any;
    results: ISettings[];
}

export interface ISettings{
    name:string;
    identifier:string;
    verbose_name:string;
    value: any,
    help_text: string
    section:string
    field:{
        input_type:string
        widget:{
            class:string
        }
    }
    additional_data: any
}