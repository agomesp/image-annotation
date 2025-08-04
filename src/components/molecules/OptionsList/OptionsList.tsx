import { SidebarMenu, SidebarMenuButton, SidebarMenuItem } from "@/components/ui/sidebar.tsx";
import type { OptionsListProps } from "./OptionsList.types.ts";
import { Skeleton } from "@/components/ui/skeleton.tsx";

const OptionsList: React.FC<OptionsListProps> = ({ options, isLoading, onSelect, selectedOption }) => {
    return (
        <SidebarMenu className="overflow-scroll h-full">
            {isLoading ?
                <Skeleton className="h-4 w-[240px]" />
                : options && options.length > 0 ? options?.map((option) => (
                    <SidebarMenuItem className="cursor-pointer" key={option.id} onClick={() => onSelect(option)}>
                        <SidebarMenuButton asChild isActive={option.id === selectedOption}>
                            <span>{option.name}</span>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                ))
                :
                <SidebarMenuItem>
                    <span className="text-gray-400">No options found</span>
                </SidebarMenuItem>
            }
        </SidebarMenu>
    )
}

export default OptionsList