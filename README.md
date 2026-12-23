# anonymous

The API behind **Anonymous**, a public journal where anyone can write and everyone can read.
The interface lives in [anonymous-ui](https://github.com/hari-soa/anonymous-ui).

## The idea

A quiet place to put down a story, a feeling or a thought, without a name and without an account.
There are no replies, no likes and no messages sent to someone: it is a journal, not an inbox.
Once a thought is published, it stays.

## What you will find

| Route | What it does |
| --- | --- |
| `GET /entries` | Reads the journal, newest first, 20 entries at a time |
| `POST /entries` | Publishes an entry made of a title and a content |
| `GET /health` | Tells whether the journal is awake |
| `GET /docs` | Interactive documentation of the API |

Each entry keeps its title, its content, and the date and time it was published. Nothing about its author is saved in the journal.
