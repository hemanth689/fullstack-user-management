import React, { useState, useEffect } from "react";
import { Box, Button, Stack } from "@mui/material";

export default function CustomPagination({ page, totalPages, onPageChange }) {
  const windowSize = 10;
  const [windowStartPage, setWindowStartPage] = useState(0);
  const lastWindowStart = Math.max(totalPages - windowSize, 0);

  useEffect(() => {
    if (page < windowStartPage) {
      setWindowStartPage(Math.max(page - windowSize + 1, 0));
    } else if (page >= windowStartPage + windowSize) {
      setWindowStartPage(Math.min(page, lastWindowStart));
    }
  }, [page, windowStartPage, lastWindowStart]);

  const startPage = windowStartPage;
  const endPage = Math.min(windowStartPage + windowSize, totalPages);

  return (
    <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", mt: 3 }}>
      <Stack direction="row" spacing={1}>
        <Button variant="outlined" onClick={() => onPageChange(Math.max(page - 1, 0))} disabled={page === 0}>
          Prev
        </Button>

        {Array.from({ length: endPage - startPage }, (_, i) => {
          const pageNum = startPage + i;
          return (
            <Button
              key={pageNum}
              variant={page === pageNum ? "contained" : "outlined"}
              onClick={() => onPageChange(pageNum)}
            >
              {pageNum + 1}
            </Button>
          );
        })}

        <Button variant="outlined" onClick={() => onPageChange(Math.min(page + 1, totalPages - 1))} disabled={page >= totalPages - 1}>
          Next
        </Button>
      </Stack>
    </Box>
  );
}
