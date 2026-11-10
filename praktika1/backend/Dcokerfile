# ---------- Этап 1: сборка ----------
FROM golang:1.22-alpine AS builder

WORKDIR /build

# Сначала только зависимости: этот слой кэшируется, пока go.mod/go.sum не менялись
COPY go.mod go.sum ./
RUN go mod download

# Теперь исходники и сборка статического бинарника
COPY . .

# -ldflags="-s -w" убирает отладочную информацию, бинарник меньше
RUN CGO_ENABLED=0 GOOS=linux go build -ldflags="-s -w" -o /out/app ./main.go

# ---------- Этап 2: исполнение ----------
# distroless: без shell и пакетного менеджера, минимум поверхности атаки.
# nonroot-вариант запускается не от root.
FROM gcr.io/distroless/static-debian12:nonroot

WORKDIR /app
COPY --from=builder /out/app /app/app

EXPOSE 8080

ENTRYPOINT ["/app/app"]