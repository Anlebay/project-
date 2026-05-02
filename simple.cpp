#include "splashkit.h"
#include "utilities.h"
#include "splashkit-arrays.h"
struct product_data
{
    string name;
    double cost_price;
    double sale_price;
    int stock;
};
struct store_data
{
    dynamic_array<product_data> products;
    double total_sales;
    double total_profits;
};
void print_product(const product_data &product)
{
    write_line("Product Name: " + product.name);
    write_line("Cost Price: " + to_string(product.cost_price));
    write_line("Sale Price: " + to_string(product.sale_price));
    write_line("Stock: " + to_string(product.stock));
}
product_data read_product()
{
    product_data p;
    do
    {
        p.name = read_string("Enter product name: ");
        if (p.name == "")
        {
            write_line("Name cannot be empty. Please try again.");
        }
    } while (p.name == "");

    p.cost_price = read_double("Enter cost price: ");
    p.sale_price = read_double("Enter sale price: ");
    p.stock = read_integer("Enter the number of product: ");
    return p;
}
void add_product(store_data &store)
{
    product_data product = read_product();
    add(store.products, product);
    write_line("Product '" + product.name + "' added to store.");
}
void list_product(const store_data &store)
{
    for (int i = 0; i < length(store.products); i++)
    {
        write(to_string(i + 1) + ".");
        print_product(store.products[i]);
    }
    write_line("There are a total of" + to_string(length(store.products)) + " products.");
}

int find_product(const store_data &store)
{
    string search_text;
    bool found = false;
    if (length(store.products) == 0)
    {
        write_line("No products added yet.");
        return -1;
    }

    search_text = read_string("Search product name: ");

    for (int i = 0; i < length(store.products); i++)
    {
        if (contains(store.products[i].name, search_text))
        {
            write_line(to_string(i + 1) + ". " + store.products[i].name);
            found = true;
        }
    }

    if (!found)
    {
        write_line("No matching products.");
        return -1;
    }
    int index = read_integer("Select a product: ") - 1;

    if (!contains(store.products[index].name, search_text))
    {
        write_line("Invalid selection.");
        return -1;
    }

    return index;
}
void sell_product(store_data &store)
{
    int index = find_product(store);

    if (index == -1)
        return;
    if (store.products[index].stock == 0)
    {
        write_line("No stock available for this product.");
        return;
    }

    int units = read_integer("Enter number of units sold: ");

    double sale_total = store.products[index].sale_price * units;
    double cost_total = store.products[index].cost_price * units;
    double profit_total = sale_total - cost_total;

    store.products[index].stock -= units;

    store.total_sales += sale_total;
    store.total_profits += profit_total;

    write_line("Sold " + to_string(units) + " units");
    write_line("Revenue: $" + to_string(sale_total, 2) + ", Profit: $" + to_string(profit_total, 2));
}
void delete_product(store_data &store)
{
    int index = find_product(store);
    if (index == -1)
        return;

    string name = store.products[index].name;
    remove(store.products, index);

    write_line("Delete '" + name + "'");
}
enum menu_option
{
    ADD_PRODUCT = 1,
    DELETE_PRODUCT,
    UPDATE_PRODUCT,
    SELL_PRODUCT,
    PRINT_STATUS,
    LIST_PRODUCT,
    QUIT
};
void print_main_menu()
{
    write_line("Main menu");
    write_line("1. Add a new product");
    write_line("2. Delete a product");
    write_line("3. Update a product");
    write_line("4. Sell a product");
    write_line("5. Print Status");
    write_line("6. List products");
    write_line("7. Quit");
}
enum update_product_option
{
    UPDATE_NAME = 1,
    UPDATE_COST_PRICE,
    UPDATE_SALE_PRICE,
    UPDATE_STOCK,
    UPDATE_QUIT
};
void print_update_menu()
{
    write_line("Update Menu");
    write_line("1. Update name");
    write_line("2. Update cost price");
    write_line("3. Update sale price");
    write_line("4. Update stock");
    write_line("5. Quit");
}
void update_product(store_data &store)
{
    int index = find_product(store);

    if (index == -1)
        return;

    update_product_option option;

    do
    {
        write_line("Current details:");
        print_product(store.products[index]);
        write_line("");

        print_update_menu();

        option = (update_product_option)read_integer("Enter an option: ");

        switch (option)
        {
        case UPDATE_NAME:
            store.products[index].name = read_string("Enter new name: ");
            write_line("Updated name.");
            break;

        case UPDATE_COST_PRICE:
            store.products[index].cost_price = read_double("Enter new cost price: ");
            write_line("Updated cost price.");
            break;

        case UPDATE_SALE_PRICE:
            store.products[index].sale_price = read_double("Enter new sale price: ");
            write_line("Updated sale price.");
            break;

        case UPDATE_STOCK:
            store.products[index].stock = read_integer("Enter new amount in stock: ");
            write_line("Updated amount of stock.");
            break;

        case UPDATE_QUIT:
            break;
        }

    } while (option != UPDATE_QUIT);
}
void print_status(const store_data &store)
{
    double stock_value = 0;
    int low_stock = 0;

    for (int i = 0; i < length(store.products); i++)
    {
        stock_value += store.products[i].cost_price * store.products[i].stock;

        if (store.products[i].stock < 10)
            low_stock++;
    }

    write_line("== Store Report ==");
    write_line("Total sales:  $" + to_string(store.total_sales));
    write_line("Total profit: $" + to_string(store.total_profits));
    write_line("Products:     " + to_string(length(store.products)));
    write_line("Stock value:  $" + to_string(stock_value));
    write_line("Low stock (<10): " + to_string(low_stock));
}
int main()
{
    store_data store = {};
    int index = find_product(store);
    write_line("Welcome to product database!");

    menu_option option;
    do
    {
        print_main_menu();
        option = (menu_option)read_integer("Please choose an option: (1,7)");

        switch (option)
        {
        case ADD_PRODUCT:
            add_product(store);
            break;
        case DELETE_PRODUCT:
            delete_product(store);
            break;
        case UPDATE_PRODUCT:
            store.products[index].name = read_string("Enter new name: ");
            break;
        case SELL_PRODUCT:
            sell_product(store);
            break;
        case PRINT_STATUS:
            print_status(store);
            break;
        case LIST_PRODUCT:
            list_product(store);
            break;
        case QUIT:
            break;
        }
    } while (option != QUIT);
    write_line("Thank you so much");
}
