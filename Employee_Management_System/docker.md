docker exec -it my-mongo mongo

docker run -d \
  --name my-mongo \
  -p 27017:27017 \
  -e MONGO_INITDB_ROOT_USERNAME=admin \
  -e MONGO_INITDB_ROOT_PASSWORD=secret \
  -v ~/mongo-data:/data/db \
  mongo:7.0


{
    name="Reeti";
    rollno="123";
    department="cs";
    salary="10000"
}

{
    name="Pat;
    rollno="321";
    department="rob";
    salary="10000"
}

{
 "name": "Anita",
 "department": "HR",
 "experience": 5,
 "salary": 50000
}