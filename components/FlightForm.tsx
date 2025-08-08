/* eslint-disable @typescript-eslint/no-explicit-any */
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
import { format } from "date-fns";

const formSchema = z.object({
  originLocationCode: z
    .string()
    .min(3, { message: "Origin must be 3 letters" })
    .max(3, { message: "Origin must be 3 letters" })
    .regex(/^[A-Z]{3}$/, {
      message: "(e.g. JFK)",
    }),
  destinationLocationCode: z
    .string()
    .min(3, { message: "Destination must be 3 letters" })
    .max(3, { message: "Destination must be 3 letters" })
    .regex(/^[A-Z]{3}$/, {
      message: "(e.g. SFO)",
    }),
  departureDate: z.date({
    message: "Please select a departure date",
  }),
  adults: z.coerce.number().min(1, {
    message: "At least 1 passenger is required",
  }),
});

interface FlightProps {
  originLocationCode: string;
  destinationLocationCode: string;
  departureDate: Date;
  adults: number;
  onSubmit: (data: z.infer<typeof formSchema>) => void;
  loading?: boolean;
}
// Props interface
interface FlightFormProps {
  onSubmit: (data: FlightProps) => void | Promise<void>;
  loading?: boolean;
}

const FlightForm: React.FC<FlightFormProps> = ({
  onSubmit,
  loading = false,
}) => {
  const form = useForm<FlightProps>({
    resolver: zodResolver(formSchema) as any,
    defaultValues: {
      originLocationCode: "",
      destinationLocationCode: "",
      departureDate: new Date(),
      adults: 1,
    },
  });

  return (
    <div className="relative w-full flex justify-center !text-white font-sans">
      <div className="bg-white/10 backdrop-blur-md border border-white/20 p-6 py-10 rounded-xl  w-[304px] lg:w-fit flex gap-4 items-end">
        <Form {...form}>
          <form
            id="flight-form"
            onSubmit={form.handleSubmit(onSubmit)}
            className="flex flex-col lg:flex-row gap-4 max-sm:space-y-5 mx-auto"
          >
            <FormField
              control={form.control}
              name="originLocationCode"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-white">From</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="e.g. SFO"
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
              name="destinationLocationCode"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-white">To</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="e.g. JFK"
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
              name="departureDate"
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
                            format(field.value, "PPP")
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

            <FormField
              control={form.control}
              name="adults"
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

      <div className="absolute -bottom-9">
        <button
          disabled={loading}
          type={!loading ? "submit" : undefined}
          form={!loading ? "flight-form" : undefined}
          className="btn !font-sans"
        >
          <strong>{loading ? "Searching..." : "Explore"}</strong>
          <div id="container-stars">
            <div id={loading ? "stars" : ""}></div>
          </div>

          <div id="glow">
            <div className="circle"></div>
            <div className="circle"></div>
          </div>
        </button>
      </div>
    </div>
  );
};

export default FlightForm;
