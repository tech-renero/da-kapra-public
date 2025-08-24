import Card from "./card";
export default function Product(props: {
  label: string;
  title: string;
  description: string;
  type :string;
  certification: string;
  capacity: string;
  message: string;
  requestQuote: string;
}) {
  return (
    <>
      <Card
        label={props.label}
        title={props.title}
        description={props.description}
      >
        <div className="w-full flex flex-col gap-2 text-sm mt-2">
          {/* Certifications */}
          <div className="flex flex-col sm:flex-row gap-1 sm:gap-2 sm:items-start">
            <span className="font-semibold sm:min-w-[120px]">
              {props.type}
            </span>
            <span>{props.certification}</span>
          </div>

          <div className="border-t border-gray-200" />

          {/* Capacity */}
          <div className="flex flex-col sm:flex-row gap-1 sm:gap-2 sm:items-start">
            <span className="font-semibold sm:min-w-[120px]">Capacity:</span>
            <span>{props.capacity}</span>
          </div>

          <div className="border-t border-gray-200" />

          {/* Contact */}
          <div className="flex flex-col sm:flex-row gap-2 sm:gap-2 sm:items-center">
            <span className="font-semibold sm:min-w-[120px]">Contact:</span>
            <div className="flex flex-row gap-4">
              <a
                href={props.message}
                className="font-semibold text-primary hover:underline"
              >
                Message
              </a>
              <a
                href={props.requestQuote}
                className="font-semibold text-primary hover:underline"
              >
                Request Quote
              </a>
            </div>
          </div>
        </div>
      </Card>
    </>
  );
}
