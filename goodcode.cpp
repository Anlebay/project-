#include <splashkit.h>
#include "utilities.h"
#include "splashkit-arrays.h"

const int WIDTH_WINDOW = 1280;
const int HEIGHT_WINDOW = 720;

const double MAX_VALUE = 40;
const int DATA_SIZE = 40;
const int MARGIN = 1;
void fill_array_random(fixed_array<int, DATA_SIZE> &data, int min, int max)
{
    for (int i = 0; i < DATA_SIZE; i++)
    {
        data[i] = rnd(min, max);
    }
}
void visualize_array(const fixed_array<int, DATA_SIZE> &data, int highlight_index)
{
    clear_screen(COLOR_WHITE);

    int x, y, bar_width, bar_distance, bar_height;

    bar_distance = WIDTH_WINDOW / DATA_SIZE;
    bar_width = bar_distance - MARGIN * 2;

    for (int i = 0; i < DATA_SIZE; i++)
    {
        bar_height = data[i] / MAX_VALUE * HEIGHT_WINDOW;
        x = i * bar_distance + MARGIN;
        y = HEIGHT_WINDOW - bar_height;

        color bar_color = (i == highlight_index) ? COLOR_HOT_PINK : COLOR_AQUAMARINE;
        color outline_color = (i == highlight_index) ? COLOR_BLUE : COLOR_BISQUE;
        fill_rectangle(bar_color, x, y, bar_width, bar_height);
        draw_rectangle(outline_color, x, y, bar_width, bar_height);
    }
    refresh_screen(60);
}
void bubble_sort_pass(fixed_array<int, DATA_SIZE> &data, int range)
{
    int temp;

    for (int i = 0; i < range - 1; i++)
    {
        visualize_array(data, i);
        if (data[i] > data[i + 1])
        {
            temp = data[i];
            data[i] = data[i + 1];
            data[i + 1] = temp;
        }
    }
}
void bubble_sort(fixed_array<int, DATA_SIZE> &data)
{
    for (int i = length(data); i > 1; i--)
    {
        bubble_sort_pass(data, i);
    }
    visualize_array(data, -1);
}
int main()
{
    fixed_array<int, DATA_SIZE> data;
    fill_array_random(data, 10, 40);
    open_window("Bình đẹp trai no 1", WIDTH_WINDOW, HEIGHT_WINDOW);
    bubble_sort(data);
    while (!quit_requested())
    {
        process_events();
    }
}