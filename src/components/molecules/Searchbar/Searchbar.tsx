import { Input } from "@/components/ui/input"
import { useSearch } from "./hooks/useSearch";

const SearchBar = () => {
    const { searchRef, handleSearch } = useSearch()

    return (
        <div className="search-bar mb-4">
            <Input
                type="text"
                placeholder="Search options..."
                ref={searchRef}
                onChange={handleSearch}
            />
        </div>
    )
}

export default SearchBar