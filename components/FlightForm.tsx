"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { CalendarIcon } from "lucide-react";
import { Calendar } from "./ui/calendar";
import { cn } from "@/lib/utils";
import { formatDate } from "date-fns";

const formSchema = z.object({});

const FlightForm = ({ onSubmit, loading }: FlightProps) => {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {},
  });

  return (
    <div className="relative w-full flex justify-center !text-white">
      {/* Main Card */}
      <div className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-xl  w-fit flex gap-4 items-end">
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="flex flex-col lg:flex-row gap-4 max-sm:space-y-5"
          >
            {/* From */}
            <FormField
              control={form.control}
              name=""
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-white">From</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Dhaka"
                      className="w-[200px] py-6"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* To */}
            <FormField
              control={form.control}
              name=""
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-white">To</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Where to?"
                      className="w-[200px] py-6"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name=""
              render={({ field }) => (
                <FormItem className="flex flex-col">
                  <FormLabel>Departure Date</FormLabel>
                  <Popover>
                    <PopoverTrigger asChild>
                      <FormControl>
                        <Button
                          variant={"outline"}
                          className={cn(
                            "w-[200px] py-6 bg-transparent hover:bg-none cursor-pointer",
                            !field.value && "text-muted-foreground"
                          )}
                        >
                          {field.value ? (
                            formatDate(field.value, "PPP")
                          ) : (
                            <span>Pick a date</span>
                          )}
                          <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                        </Button>
                      </FormControl>
                    </PopoverTrigger>
                    <PopoverContent
                      className="w-auto p-0 cursor-pointer"
                      align="start"
                    >
                      <Calendar
                        className="cursor-pointer"
                        mode="single"
                        selected={field.value}
                        onSelect={field.onChange}
                        disabled={(date) =>
                          date < new Date() || date < new Date("1900-01-01")
                        }
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Return */}
            <FormField
              control={form.control}
              name=""
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-white">Passengers</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      className="w-[200px] py-6"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </form>
        </Form>
      </div>

      {/* Button positioned below and centered */}
      <div className="absolute -bottom-6">
        <Button
          type="submit"
          form="flight-form"
          className="rounded-full px-6 py-2 shadow-lg"
        >
          🔍 Explore
        </Button>
      </div>
    </div>
  );
};

export default FlightForm;
