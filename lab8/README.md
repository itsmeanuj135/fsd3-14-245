# GraphQL
- a query language
- alternative of Rest API
## Rest Api Problems
*  Overfetching
*  Underfetching
*  single endpoint

- uses diff APIs for differnt data

## GraphQL have three points
- query -> to read data
- mutation -> insert , update , delete
- subscription -> real time database updates (notifications)

## Schema : structure of data (record)
```
it defiens what data available and which type of 

type student {
    id : ID,
    name: String,
    email: String,
    rollNumber: String!
}
```

## Types

Int ,Float , String , Boolean , ID

## Resolvers

javascript functions responsible for providing the data req by GraphQL

```
const resolvers = {
    Query: {
        students :()=>students
    }
}
```