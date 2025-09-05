  "use client";

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchPlayerResult } from "@/redux/slices/PlayerResultSlice";
import { motion } from "framer-motion";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function PlayerStatsUser({ userId, ladderId }) {
  const dispatch = useDispatch();
  const { data, loading, error } = useSelector((state) => state.playerResult);

  useEffect(() => {
    if (userId && ladderId) {
      dispatch(fetchPlayerResult({ user_id: userId, ladder_id: ladderId }));
    }
  }, [userId, ladderId, dispatch]);

  if (loading) {
    return (
      <Card className="w-full shadow-md">
        <CardHeader>
          <CardTitle>Player Statistics</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <Skeleton className="h-8 w-full" />
          <Skeleton className="h-8 w-full" />
          <Skeleton className="h-8 w-full" />
        </CardContent>
      </Card>
    );
  }

  if (error) {
    return (
      <Card className="w-full shadow-md">
        <CardHeader>
          <CardTitle className="text-red-600">Error</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-red-500">{error}</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <Card className="w-full shadow-lg rounded-2xl">
        <CardHeader>
          <CardTitle className="text-lg font-bold">
            Player Stats
          </CardTitle>
        </CardHeader>
        <CardContent>
          {data ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Total Games</TableHead>
                  <TableHead className="text-green-600">Wins</TableHead>
                  <TableHead className="text-red-600">Losses</TableHead>
                  <TableHead>Win %</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <motion.tr
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                  className="border-b"
                >
                  <TableCell>{data.total_game}</TableCell>
                  <TableCell className="font-semibold text-green-600">
                    {data.total_win}
                  </TableCell>
                  <TableCell className="font-semibold text-red-600">
                    {data.total_lost}
                  </TableCell>
                  <TableCell className="font-semibold">
                    {data.win_percentage}%
                  </TableCell>
                </motion.tr>
              </TableBody>
            </Table>
          ) : (
            <p className="text-gray-500">No stats found for this player.</p>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}