#include "splashkit.h"
#include "utilities.h"
#include "splashkit-arrays.h"

struct song_data
{
    string name;
    string unique_id;
    string path;
    bool status;
    int time_played = 0;
};
struct music_player_data
{
    dynamic_array<song_data> song;
    int next_id;
};
string generate_id(int next_id)
{
    return "song-" + to_string(next_id);
}
void print_song(const song_data &song)
{
    write_line("Song Name: " + song.name);
    write_line("Path: " + song.path);
    write_line("Unique ID: " + song.unique_id);
    write_line("Time Played: " + to_string(song.time_played));

    if (song.status == true)
    {
        write_line("Loved: Yes");
    }
    else
    {
        write_line("Loved: No");
    }
}
void add_song(music_player_data &music)
{
    song_data s;
    do
    {
        s.name = read_string("Enter the name of song: ");
        if (s.name == "")
        {
            write_line("Name cannot be empty. Please try again.");
        }
    } while (s.name == "");

    s.path = read_string("Enter a path to the file the song was loaded from: ");
    s.status = read_bool("Do you love this song [Y/n]: ");

    s.time_played = 0;

    s.unique_id = generate_id(music.next_id);

    load_music(s.unique_id, s.path);
    add(music.song, s);

    music.next_id++;
    write_line("Song added successfully!");
}
int find_song(const music_player_data &music)
{
    string search_text;
    bool found = false;
    if (length(music.song) == 0)
    {
        write_line("There is no available song");
        return -1;
    }
    search_text = read_string("Search the song name: ");
    for (int i = 0; i < length(music.song); i++)
    {
        if (contains(music.song[i].name, search_text))
        {
            write_line(to_string(i + 1) + ". " + music.song[i].name);
            found = true;
        }
    }
    if (!found)
    {
        write_line("No matching song.");
        return -1;
    }
    int index = read_integer("Select a song: ") - 1;

    if (!contains(music.song[index].name, search_text))
    {
        write_line("Invalid selection.");
        return -1;
    }

    return index;
}
enum update_menu
{
    UPDATE_SONG_NAME = 1,
    UPDATE_SONG_LOVED,
    RESET_TIMES_PLAYED,
    DELETE_SONG,
    QUIT_UPDATE_SONG
};
void print_update_menu()
{
    write_line("Update Menu");
    write_line("1. Update name");
    write_line("2. Update loved");
    write_line("3. Reset time played");
    write_line("4. Delete");
    write_line("5. Quit");
}
void update_song(music_player_data &player)
{
    int index = find_song(player);

    if (index == -1)
        return;

    update_menu option;

    do
    {
        write_line("Current song details:");
        print_song(player.song[index]);
        write_line("");

        print_update_menu();

        option = (update_menu)read_integer("Enter an option: ");

        switch (option)
        {
        case UPDATE_SONG_NAME:
            player.song[index].name = read_string("Enter new name: ");
            write_line("Updated song name.");
            break;

        case UPDATE_SONG_LOVED:
            player.song[index].status = !player.song[index].status;
            write_line("Updated loved status.");
            break;

        case RESET_TIMES_PLAYED:
            player.song[index].time_played = 0;
            write_line("Times played reset.");
            break;

        case DELETE_SONG:
            remove(player.song, index);
            write_line("Song deleted.");
            option = QUIT_UPDATE_SONG;
            break;

        case QUIT_UPDATE_SONG:
            break;
        }

    } while (option != QUIT_UPDATE_SONG);
}
void play_song(music_player_data &music)
{
    int index = find_song(music);
    if (index == -1)
        return;

    music.song[index].time_played++;

    play_music(music.song[index].unique_id);

    write_line("Now playing: " + music.song[index].name);
}
void pause_resume_song()
{
    if (music_playing())
    {
        pause_music();
        write_line("Music paused.");
    }
    else
    {
        resume_music();
        write_line("Music resumed.");
    }
}
void print_status(const music_player_data &player)
{
    int total_played = 0;
    int loved_count = 0;

    for (int i = 0; i < length(player.song); i++)
    {
        total_played += player.song[i].time_played;

        if (player.song[i].status)
        {
            loved_count++;
        }
    }

    write_line("== Music Player Status ==");
    write_line("Number of songs: " + to_string(length(player.song)));
    write_line("Total songs played: " + to_string(total_played));
    write_line("Total loved songs: " + to_string(loved_count));
}
enum main_menu
{
    ADD_NEW_SONG = 1,
    UPDATE_SONG,
    PLAY_SONG,
    PAUSE_RESUME_SONG,
    PRINT_STATUS,
    QUIT
};
void print_main_menu()
{
    write_line("Main menu");
    write_line("1. Add a new song");
    write_line("2. Update a song");
    write_line("3. Play a song");
    write_line("4. Pause or resume");
    write_line("5. Print status");
    write_line("6. Quit");
}
int main()
{
    music_player_data player = {};
    write_line("Music Player v.1");

    main_menu option;
    do
    {
        print_main_menu();
        option = (main_menu)read_integer("Choose your option! ");
        switch (option)
        {
        case ADD_NEW_SONG:
            add_song(player);
            break;
        case UPDATE_SONG:
            update_song(player);
            break;
        case PLAY_SONG:
            play_song(player);
            break;
        case PAUSE_RESUME_SONG:
            pause_resume_song();
            break;
        case PRINT_STATUS:
            print_status(player);
            break;
        case QUIT:
            break;
        default:
            break;
        }

    } while (option != QUIT);
    write_line("Bye!");
}