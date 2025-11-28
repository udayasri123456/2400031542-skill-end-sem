
import React, { useState } from "react";
import { DragDropContext, Droppable, Draggable } from "react-beautiful-dnd";

// Initial list of courses
const initialCourses = [
  { id: "course-1", content: "Mathematics" },
  { id: "course-2", content: "Computer Networks" },
  { id: "course-3", content: "Operating Systems" },
  { id: "course-4", content: "Data Structures" },
  { id: "course-5", content: "Database Management Systems" },
  { id: "course-6", content: " Daa"},
];

// Reorder helper function
const reorder = (list, startIndex, endIndex) => {
  const result = Array.from(list);
  const [removed] = result.splice(startIndex, 1);
  result.splice(endIndex, 0, removed);
  return result;
};

// Component for a single course item
const CourseItem = ({ course, index }) => {
  return (
    <Draggable draggableId={course.id} index={index}>
      {(provided) => (
        <div
          className="course-item"
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          style={{
            padding: "10px",
            margin: "5px 0",
            backgroundColor: "#f2f2f2",
            borderRadius: "5px",
            border: "1px solid #ccc",
            ...provided.draggableProps.style,
          }}
        >
          {course.content}
        </div>
      )}
    </Draggable>
  );
};

const CourseListApp = () => {
  const [courses, setCourses] = useState(initialCourses);

  const onDragEnd = (result) => {
    if (!result.destination) return;

    const newOrder = reorder(
      courses,
      result.source.index,
      result.destination.index
    );

    setCourses(newOrder);
  };

  return (
    <div style={{ width: "400px", margin: "20px auto", fontFamily: "Arial" }}>
      <h2>📘 Course List</h2>
      <p>Drag and drop to rearrange the courses.</p>

      <DragDropContext onDragEnd={onDragEnd}>
        <Droppable droppableId="course-list">
          {(provided) => (
            <div
              ref={provided.innerRef}
              {...provided.droppableProps}
              style={{
                padding: "10px",
                backgroundColor: "#e9e9e9",
                borderRadius: "8px",
              }}
            >
              {courses.map((course, index) => (
                <CourseItem key={course.id} course={course} index={index} />
              ))}
              {provided.placeholder}
            </div>
          )}
        </Droppable>
      </DragDropContext>

      <h3>✔ Updated Order:</h3>
      <ol>
        {courses.map((course) => (
          <li key={course.id}>{course.content}</li>
        ))}
      </ol>
    </div>
  );
};

export default CourseListApp;