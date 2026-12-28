import { FC } from "react";
import { Select, SelectContent, SelectItem, SelectTrigger } from "../select";
import { SelectValue } from "@radix-ui/react-select";
import { Button } from "../button";
import { ChevronLeft, ChevronRight } from "lucide-react";
// simple pagination UI; previous imports unused after refactor

interface Props {
  maxPages: number;
  page: number;
  setPage: (page: number) => void;
  pageSize: number;
  setPageSize: (pageSize: number) => void;
}

const WZPagination: FC<Props> = ({
  maxPages,
  page,
  setPage,
  pageSize,
  setPageSize,
}) => {
  const totalPages = Math.max(1, Math.ceil(maxPages));
  const lastIndex = Math.max(0, totalPages - 1);

  return (
    <div className="flex items-center justify-between gap-4 mt-2">
      <div></div>
      <div className="flex items-center gap-4">
        <Button
          className="btn bg-white"
          variant={"outline"}
          onClick={() => setPage(Math.max(0, page - 1))}
          disabled={page <= 0}
        >
          <ChevronLeft />
          Prev
        </Button>
        <div className="text-sm">
          Seite {page + 1} von {totalPages}
        </div>
        <Button
          className="btn bg-white"
          variant={"outline"}
          onClick={() => setPage(Math.min(lastIndex, page + 1))}
          disabled={page >= lastIndex}
        >
          Next
          <ChevronRight />
        </Button>
      </div>

      <div className="flex items-center gap-2">
        <label className="text-sm">Pro Seite</label>
        <Select
          value={pageSize.toString()}
          onValueChange={(val: string | null) => {
            setPageSize(val ? parseInt(val) : 10);
            setPage(0);
          }}
        >
          <SelectTrigger className="bg-white">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={"10"}>10</SelectItem>
            <SelectItem value={"25"}>25</SelectItem>
            <SelectItem value={"50"}>50</SelectItem>
            <SelectItem value={"100"}>100</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
};

export default WZPagination;
