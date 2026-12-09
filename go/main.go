package main

import "fmt"

type product struct {
	name            string
	format          string
	priceKopecks    int
	discountPercent int
	stock           int
	hotSwap         bool
}

type cartItem struct {
	product  product
	quantity int
}

func discountedPrice(priceKopecks, discountPercent int) int {
	return priceKopecks - (priceKopecks*discountPercent+50)/100
}

func cartTotal(items []cartItem) int {
	total := 0
	for _, item := range items {
		unitPrice := discountedPrice(item.product.priceKopecks, item.product.discountPercent)
		total += unitPrice * item.quantity
	}
	return total
}

func main() {
	keyboard := product{
		name:            "AULA F75",
		format:          "75%",
		priceKopecks:    899000,
		discountPercent: 10,
		stock:           7,
		hotSwap:         true,
	}
	unitPrice := discountedPrice(keyboard.priceKopecks, keyboard.discountPercent)
	savings := keyboard.priceKopecks - unitPrice

	status := "В наличии"
	if keyboard.stock == 0 {
		status = "Нет в наличии"
	} else if keyboard.stock < 5 {
		status = "Мало в наличии"
	}

	description := fmt.Sprintf("%s, формат %s", keyboard.name, keyboard.format)
	if keyboard.hotSwap {
		description += ", Hot-swap"
	}

	items := []cartItem{
		{product: keyboard, quantity: 2},
		{product: product{name: "Keychron C3 Pro", priceKopecks: 499000}, quantity: 1},
	}
	total := cartTotal(items)

	fmt.Printf("Товар: %s\n", keyboard.name)
	fmt.Printf("Цена: %d,%02d ₽\n", keyboard.priceKopecks/100, keyboard.priceKopecks%100)
	fmt.Printf("Скидка (%d%%): %d,%02d ₽\n", keyboard.discountPercent, savings/100, savings%100)
	fmt.Printf("Цена со скидкой: %d,%02d ₽\n", unitPrice/100, unitPrice%100)
	fmt.Printf("Статус: %s\n", status)
	fmt.Printf("Краткое описание: %s\n", description)
	fmt.Printf("Корзина: %s × %d, %s × %d\n", items[0].product.name, items[0].quantity, items[1].product.name, items[1].quantity)
	fmt.Printf("Итого в корзине: %d,%02d ₽\n", total/100, total%100)
}
