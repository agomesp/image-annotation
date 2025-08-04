

export type Option = {
    id: number;
    name: string;
}

export type OptionsListProps = {
    options?: Option[];
    isLoading: boolean;
    onSelect: (option: Option) => void;
    selectedOption: number | null;
}