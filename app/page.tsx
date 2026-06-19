import Image from "next/image";
import { Button, Container, Stack } from "react-bootstrap";

export default function Home() {
  return (
    <div className="d-flex flex-column flex-grow-1 align-items-center justify-content-center bg-body-secondary min-vh-100">
      <Container
        as="main"
        className="d-flex flex-column flex-grow-1 align-items-center justify-content-between py-5 px-4 bg-body text-center text-sm-start"
        style={{ maxWidth: "48rem" }}
      >
        <Image
          src="/next.svg"
          alt="Next.js logo"
          width={100}
          height={20}
          priority
          className="mb-4"
        />
        <Stack gap={4} className="align-items-center align-items-sm-start mb-4">
          <h1 className="fs-2 fw-semibold mb-0" style={{ maxWidth: "20rem" }}>
            To get started, edit the page.tsx file.
          </h1>
          <p className="fs-5 text-body-secondary mb-0" style={{ maxWidth: "28rem" }}>
            Looking for a starting point or more instructions? Head over to{" "}
            <a
              href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
              className="fw-medium link-body-emphasis"
            >
              Templates
            </a>{" "}
            or the{" "}
            <a
              href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
              className="fw-medium link-body-emphasis"
            >
              Learning
            </a>{" "}
            center.
          </p>
        </Stack>
        <Stack
          direction="horizontal"
          gap={3}
          className="flex-column flex-sm-row w-100 justify-content-center justify-content-sm-start"
        >
          <Button
            variant="dark"
            href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-pill d-inline-flex align-items-center justify-content-center gap-2 px-4"
            style={{ minHeight: "3rem" }}
          >
            <Image
              src="/vercel.svg"
              alt="Vercel logomark"
              width={16}
              height={16}
            />
            Deploy Now
          </Button>
          <Button
            variant="outline-secondary"
            href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-pill px-4"
            style={{ minHeight: "3rem" }}
          >
            Documentation
          </Button>
        </Stack>
      </Container>
    </div>
  );
}
